import React, { useState } from "react";
import {
  Form,
  Row,
  Col,
  Radio,
  DatePicker,
  TimePicker,
  InputNumber,
  Checkbox,
  Button,
  Typography,
  Divider,
  Card,
  Input,
} from "antd";
import { validateSchedulerForm } from "../../validation/syncJobSchedulerValidate";
import { toast } from "react-toastify";
import { useSync } from "../../hooks/useSync";
import { useNavigate } from "react-router-dom";
import moment from "moment";

const { Title } = Typography;

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const SyncJobSchedulerForm = () => {
  const [form] = Form.useForm();
  const { submitJob } = useSync();
  const navigate = useNavigate();

  const scheduleType = Form.useWatch("scheduleType", form);

  const onFinish = async (values) => {
    function toUTC(date, time) {
      if (!date || !time) return null;
      // Combine date and time into a single moment object in local time
      const localDateTime = moment({
        year: date.year(),
        month: date.month(),
        date: date.date(),
        hour: time.hour(),
        minute: time.minute(),
        second: time.second() || 0,
        millisecond: 0,
      });

      // Convert to UTC and return as ISO string
      return localDateTime.utc();
    }

    // Convert startDate/startTime and endDate/endTime to UTC ISO strings
    const startDateTimeUTC = toUTC(
      moment(values.startDate?.toISOString()),
      moment(values.startTime?.toISOString())
    );
    const endDateTimeUTC =
      values.endDate && values.endTime
        ? toUTC(
            moment(values.endDate?.toISOString()),
            moment(values.endTime?.toISOString())
          )
        : "";

    // You can use these UTC values in your payload if needed

    const payload = {
      scheduledName: values.ScheduledName,
      scheduleType: values.scheduleType ?? "Recurring",
      recurs: values.recurs ?? "",
      startDate: startDateTimeUTC.format("YYYY-MM-DD") ?? "",
      startTime: startDateTimeUTC.format("HH:mm:ss") ?? "",
      dailyInterval:
        values.dailyInterval !== undefined && values.dailyInterval !== null
          ? String(values.dailyInterval)
          : "",
      weeklyInterval:
        values.weeklyInterval !== undefined && values.weeklyInterval !== null
          ? String(values.weeklyInterval)
          : "",
      weeklyDays: Array.isArray(values.weeklyDays) ? values.weeklyDays : [],
      endType:
        values.scheduleType !== "Recurring" ? "Never" : values.endType ?? "On",
      endDate:
        endDateTimeUTC && moment.isMoment(endDateTimeUTC)
          ? endDateTimeUTC.format("YYYY-MM-DD")
          : "",
      endTime:
        endDateTimeUTC && moment.isMoment(endDateTimeUTC)
          ? endDateTimeUTC.format("HH:mm:ss")
          : "",
      endOccurrences:
        values.endOccurrences !== undefined && values.endOccurrences !== null
          ? String(values.endOccurrences)
          : "",
    };

    const validationResult = validateSchedulerForm(payload);
    console.log("validationResult", validationResult);
    if (!validationResult.isValid) {
      Object.entries(validationResult).forEach(([k, v]) => {
        if (k !== "isValid" && v) form.setFields([{ name: k, errors: [v] }]);
      });
      toast.error("Please fix the errors in the form.");
      return;
    }

    await submitJob(payload);
    form.resetFields();
    // Use navigation instead of window.location.href
    navigate("/dashboard");
  };

  return (
    <Card bordered>
      <Form
        layout="vertical"
        form={form}
        onFinish={onFinish}
        initialValues={{
          scheduleType: "Recurring",
          recurs: "",
          startDate: null,
          startTime: null,
          dailyInterval: 1,
          weeklyInterval: 1,
          weeklyDays: [],
          endType: "On",
          endDate: null,
          endTime: null,
          endOccurrences: "",
        }}
      >
        <Title level={4}>Schedule Sync Job</Title>

        <Form.Item
          name="ScheduledName"
          label="Scheduled Name"
          rules={[
            { required: true, message: "Please enter a scheduled name" },
            {
              max: 100,
              message: "Scheduled name cannot exceed 100 characters",
            },
          ]}
        >
          <Input
            style={{ width: "100%" }}
            stringMode
            placeholder="Enter scheduled name"
            formatter={(value) => value}
            parser={(value) => value}
            maxLength={100}
          />
        </Form.Item>

        {/* Schedule Type */}
        <Form.Item name="scheduleType" label="Schedule Type">
          <Radio.Group style={{ flexWrap: "wrap" }}>
            <Radio value="One Time">One Time</Radio>
            <Radio value="Recurring">Recurring</Radio>
          </Radio.Group>
        </Form.Item>

        {/* Start Date & Time */}
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              name="startDate"
              label="Start Date"
              rules={[{ required: true, message: "Select a start date" }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="startTime"
              label="Start Time"
              rules={[{ required: true, message: "Select a start time" }]}
            >
              <TimePicker
                style={{ width: "100%" }}
                format="hh:mm A"
                use12Hours
              />
            </Form.Item>
          </Col>
        </Row>

        {/* Recurrence Section */}
        <Form.Item noStyle shouldUpdate dependencies={["scheduleType"]}>
          {({ getFieldValue }) =>
            getFieldValue("scheduleType") === "Recurring" && (
              <>
                <Form.Item
                  name="recurs"
                  label="Recurs"
                  rules={[{ required: true, message: "Select recurs type" }]}
                >
                  <Radio.Group style={{ flexWrap: "wrap" }}>
                    <Radio value="Daily">Daily</Radio>
                    <Radio value="Weekly">Weekly</Radio>
                    <Radio value="Monthly">Monthly</Radio>
                  </Radio.Group>
                </Form.Item>

                <Form.Item noStyle shouldUpdate dependencies={["recurs"]}>
                  {({ getFieldValue }) => {
                    const recurs = getFieldValue("recurs");

                    if (recurs === "Daily") {
                      return (
                        <Form.Item
                          hidden={true}
                          name="dailyInterval"
                          label="Every (days)"
                          rules={[
                            { required: true, message: "Input a number" },
                          ]}
                        >
                          <InputNumber min={1} style={{ width: "100%" }} defaultValue={1}/>
                        </Form.Item>
                      );
                    }

                    if (recurs === "Weekly") {
                      return (
                        <Row gutter={16}>
                          <Col xs={24} md={12} hidden={true}>
                            <Form.Item
                              name="weeklyInterval"
                              label="Every (weeks)"
                              rules={[{ required: true }]}
                              hidden={true}
                            >
                              <InputNumber min={1} style={{ width: "100%" }} defaultValue={1}/>
                            </Form.Item>
                          </Col>
                          <Col xs={24} md={24}>
                            <Form.Item
                              name="weeklyDays"
                              label="On Days"
                              rules={[
                                { required: true, message: "Select days" },
                              ]}
                            >
                              <Checkbox.Group
                                options={daysOfWeek}
                                style={{
                                  display: "flex",
                                  flexWrap: "wrap",
                                  gap: 8,
                                }}
                              />
                            </Form.Item>
                          </Col>
                        </Row>
                      );
                    }

                    return null;
                  }}
                </Form.Item>
              </>
            )
          }
        </Form.Item>

        {scheduleType !== "One Time" && (
          <>
            <Divider />

            {/* End Type */}
            <Form.Item name="endType" label="Ends">
              <Radio.Group style={{ flexWrap: "wrap" }}>
                <Radio value="Never">Never</Radio>
                <Radio value="On">On date</Radio>
                <Radio value="After">After occurrences</Radio>
              </Radio.Group>
            </Form.Item>

            {/* End Date & Time */}
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item noStyle shouldUpdate dependencies={["endType"]}>
                  {({ getFieldValue }) =>
                    getFieldValue("endType") === "On" && (
                      <Form.Item
                        name="endDate"
                        label="End Date"
                        rules={[{ required: true }]}
                      >
                        <DatePicker style={{ width: "100%" }} />
                      </Form.Item>
                    )
                  }
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item noStyle shouldUpdate dependencies={["endType"]}>
                  {({ getFieldValue }) =>
                    getFieldValue("endType") === "On" && (
                      <Form.Item
                        name="endTime"
                        label="End Time"
                        rules={[{ required: true }]}
                      >
                        <TimePicker
                          style={{ width: "100%" }}
                          format="hh:mm A"
                          use12Hours
                        />
                      </Form.Item>
                    )
                  }
                </Form.Item>
              </Col>
            </Row>

            {/* End Occurrences */}
            <Form.Item noStyle shouldUpdate dependencies={["endType"]}>
              {({ getFieldValue }) =>
                getFieldValue("endType") === "After" && (
                  <Form.Item
                    name="endOccurrences"
                    label="Occurrences"
                    rules={[{ required: true }]}
                  >
                    <InputNumber min={1} style={{ width: "100%" }} />
                  </Form.Item>
                )
              }
            </Form.Item>
          </>
        )}

        <Divider />

        {/* Buttons */}
        <Row justify="end" gutter={16}>
          <Col>
            <Button>Cancel</Button>
          </Col>
          <Col>
            <Button type="primary" htmlType="submit">
              Schedule Job
            </Button>
          </Col>
        </Row>
      </Form>
    </Card>
  );
};

export default SyncJobSchedulerForm;
