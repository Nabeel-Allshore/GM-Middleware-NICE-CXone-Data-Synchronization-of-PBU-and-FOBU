// Common Components Barrel Export
// This file exports all common components for easy importing

export { default as Button } from './Button';
export { default as Input } from './Input';
export { default as FormItem } from './FormItem';
export { default as Card } from './Card';
export { default as Typography, Title, Text, Paragraph, Link } from './Typography';
export { default as Checkbox } from './Checkbox';

// Re-export commonly used Ant Design components that don't need wrapping
export { 
  Form,
  Layout,
  Menu,
  Breadcrumb,
  Pagination,
  Steps,
  AutoComplete,
  Cascader,
  DatePicker,
  InputNumber,
  Mentions,
  Rate,
  Select,
  Slider,
  Switch,
  TimePicker,
  Transfer,
  TreeSelect,
  Upload,
  Avatar,
  Badge,
  Calendar,
  Descriptions,
  Empty,
  Image,
  List,
  Popover,
  QRCode,
  Statistic,
  Table,
  Tabs,
  Tag,
  Timeline,
  Tooltip,
  Tree,
  Alert,
  Drawer,
  Modal,
  Popconfirm,
  Progress,
  Result,
  Skeleton,
  Spin,
  Affix,
  Anchor,
  BackTop,
  ConfigProvider,
  Divider,
  FloatButton,
  Watermark,
  Space,
  Row,
  Col
} from 'antd';
