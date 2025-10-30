import React, { useEffect, useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { deleteUser } from "../redux/usersSlice";
import {
  FaPlus,
  FaEdit,
  FaExchangeAlt,
  FaUserShield,
  FaSearch,
} from "react-icons/fa";
import { PlusOutlined, TeamOutlined } from "@ant-design/icons";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Card,
  Row,
  Col,
  Table,
  Input,
  Button,
  Form,
  Space,
  Typography,
  Tooltip
} from "antd";
import { useUser } from "../../hooks/useUser";
import { useAuth } from "../../hooks/useAuth";
import { useLocation } from "react-router-dom";
import PageHeader from "../../components/PageHeader";

const { Title } = Typography;

const Admin = () => {
  const location = useLocation();
  const isAddNewUser = location.state?.isAddNewUser;
  const {
    getAllUsers,
    users,
    loading,
    searchQuery,
    updateSearchQuery,
    updateProfile,
  } = useUser();
  const { register } = useAuth();

  const [userData, setUserData] = useState({
    UserId: "",
    FirstName: "",
    LastName: "",
    UserEmail: "",
    Roles: "Admin",
    Type: "Local Authentication",
    Password: "",
  });
  const [editing, setEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  useEffect(() => {
    setShowForm(isAddNewUser);
  }, [isAddNewUser]);

  const handleSubmit = async () => {
    if (!userData.FirstName.trim() || !userData.LastName.trim()) {
      toast.error("First Name & Last Name are required!");
      return;
    }
    if (!isValidEmail(userData.UserEmail)) {
      toast.error("Please enter a valid email address!");
      return;
    }
    if (editing) {
      const payload = {
        firstName: userData.FirstName,
        lastName: userData.LastName,
      };
      await updateProfile(payload, userData.UserId);
      await getAllUsers();
    } else {
      await register({
        email: userData.UserEmail,
        firstName: userData.FirstName,
        lastName: userData.LastName,
        password: userData.Password,
        type: "local",
      });
      await getAllUsers();
    }
    resetForm();
  };

  const handleEdit = (user) => {
    setUserData({ ...user, Roles: user.Roles?.[0]?.Name });
    setEditing(true);
    setShowForm(true);
  };

  const resetForm = () => {
    setUserData({
      UserId: "",
      FirstName: "",
      LastName: "",
      UserEmail: "",
      Roles: "Admin",
      Type: "Local Authentication",
      Password: "",
    });
    setEditing(false);
    setShowForm(false);
  };


  const handleToggleStatus = async (userId, status) => {
      await updateProfile({ UserStatus: status }, userId);
      await getAllUsers();
  }

  const columns = [
    { title: "First Name", dataIndex: "FirstName", key: "FirstName" },
    { title: "Last Name", dataIndex: "LastName", key: "LastName" },
    { title: "Email", dataIndex: "UserEmail", key: "UserEmail" },
    { title: "Role", render: (u) => u.role?.[0]?.Name || userData.Roles },
    { title: "Auth Method", dataIndex: "Type", key: "Type" },
    {
      title: "All Notification",
      dataIndex: "isNotificationAll",
      key: "isNotificationAll",
      render: (isNotificationAll) => (
        <span
          style={{
            display: "inline-block",
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: isNotificationAll ? "#52c41a" : "#ff4d4f",
          }}
        />
      ),
    },
    {
      title: "Failed Notification",
      dataIndex: "isNotificationFailed",
      key: "isNotificationFailed",
      render: (isNotificationFailed) => (
        <span
          style={{
            display: "inline-block",
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: isNotificationFailed ? "#52c41a" : "#ff4d4f",
          }}
        />
      ),
    },
    { title: "Status", dataIndex: "UserStatus", key: "UserStatus",

      render: (UserStatus) => (
        <span
          style={{
            display: "inline-block",
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: UserStatus === 'Active' ? "#52c41a" : "#ff4d4f",
          }}
        />
      ),

     },
    {
      title: "Actions",
      key: "actions",
      render: (_, user) => (
        <Space>
          <Tooltip title="Edit User">
            <Button icon={<FaEdit />} onClick={() => handleEdit(user)} />
          </Tooltip>
          <Tooltip title={user.UserStatus === "Active" ? "Deactivate User" : "Activate User"}>
            <Button
              icon={<FaExchangeAlt />}
              success={user.UserStatus !== "Active"}
              danger={user.UserStatus !== "Inactive"}
              onClick={() =>
                handleToggleStatus(
                  user.UserId,
                  user.UserStatus === "Active" ? "Inactive" : "Active"
                )
              }
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <Space direction="vertical" size={0} style={{ width: "100%" }}>
      <PageHeader
        icon={<TeamOutlined />}
        title="Admin Panel - User Management"
        subtitle="Add, edit, and manage system users and their permissions."
      />
      <Card>
        <ToastContainer position="top-right" />
        <Row justify="space-between" align="middle">
          {!showForm && (
            <Input
              placeholder="Search users..."
              prefix={<FaSearch />}
              value={searchQuery}
              onChange={(e) => updateSearchQuery(e.target.value)}
              style={{ width: 300 }}
              allowClear
            />
          )}
        </Row>

        {!showForm && !users.length && (
          <Typography.Text type="secondary">
            No users found. Add users to get started.
          </Typography.Text>
        )}
        {/* {error && <Typography.Text type="danger">{error}</Typography.Text>} */}

        {!showForm ? (
          <>
            <Table
              dataSource={users}
              columns={columns}
              rowKey={(record) => record.UserId || record.id}
              loading={loading}
              style={{ marginTop: 16 }}
              size="middle"
              scroll={{ x: "max-content" }}
            />
            <Button
              type="text"
              icon={<PlusOutlined />}
              onClick={() => setShowForm(true)}
              style={{ marginTop: 16 }}
            >
              Add New User
            </Button>
          </>
        ) : (
          <Card
            title={editing ? "Edit User" : "Add New User"}
            style={{ marginTop: 16 }}
          >
            <Form layout="vertical" onFinish={handleSubmit}>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="First Name" required>
                    <Input
                      name="FirstName"
                      value={userData.FirstName}
                      onChange={handleChange}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Last Name" required>
                    <Input
                      name="LastName"
                      value={userData.LastName}
                      onChange={handleChange}
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="Email Address" required>
                    <Input
                      name="UserEmail"
                      value={userData.UserEmail}
                      onChange={handleChange}
                      disabled={editing}
                    />
                  </Form.Item>
                </Col>
                {!editing && (
                  <Col span={24}>
                    <Form.Item label="Password" required>
                      <Input.Password
                        name="Password"
                        value={userData.Password}
                        onChange={handleChange}
                      />
                    </Form.Item>
                  </Col>
                )}
                <Col span={24}>
                  <Form.Item label="Role">
                    <Input value={userData.Roles} disabled />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="Authorization Method">
                    <Input value={userData.Type} disabled />
                  </Form.Item>
                </Col>
              </Row>

              <Space style={{ marginTop: 16 }}>
                <Button type="primary" htmlType="submit">
                  {editing ? "Update User" : "Add User"}
                </Button>
                <Button onClick={resetForm}>Cancel</Button>
              </Space>
            </Form>
          </Card>
        )}
      </Card>
    </Space>
  );
};

export default Admin;
