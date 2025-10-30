import _ from 'lodash';
import moment from 'moment';

export const formatDate = (date, format = 'YYYY-MM-DD') => {
  return moment(date).format(format);
};

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const debounceSearch = _.debounce((callback, query) => {
  callback(query);
}, 300);

export const capitalizeFirstLetter = (string) => {
  return _.capitalize(string);
};

export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

export const getTimeAgo = (date) => {
  return moment(date).fromNow();
};

export const truncateText = (text, length = 100) => {
  return _.truncate(text, { length });
};

export const generateUniqueId = () => {
  return _.uniqueId();
};

export const isEmpty = (value) => {
  return _.isEmpty(value);
};

export const cloneDeep = (obj) => {
  return _.cloneDeep(obj);
};
