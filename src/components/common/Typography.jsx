import React from 'react';
import { Typography as AntTypography, theme } from 'antd';

const { Title: AntTitle, Text: AntText, Paragraph: AntParagraph, Link: AntLink } = AntTypography;

const Typography = {
  Title: ({ 
    level = 1, 
    type, 
    disabled = false, 
    mark = false, 
    code = false, 
    copyable = false, 
    delete: del = false, 
    underline = false,
    className = '',
    style = {},
    children,
    ...props 
  }) => {
    const { token } = theme.useToken();
    
    const getCustomStyles = () => {
      return {
        color: type ? undefined : token.colorText,
        ...style
      };
    };

    return (
      <AntTitle
        level={level}
        type={type}
        disabled={disabled}
        mark={mark}
        code={code}
        copyable={copyable}
        delete={del}
        underline={underline}
        className={`gm-title gm-title--level-${level} ${className}`.trim()}
        style={getCustomStyles()}
        {...props}
      >
        {children}
      </AntTitle>
    );
  },

  Text: ({ 
    type, 
    disabled = false, 
    mark = false, 
    code = false, 
    copyable = false, 
    delete: del = false, 
    underline = false,
    strong = false,
    italic = false,
    className = '',
    style = {},
    children,
    ...props 
  }) => {
    const { token } = theme.useToken();
    
    const getCustomStyles = () => {
      return {
        color: type ? undefined : token.colorText,
        ...style
      };
    };

    return (
      <AntText
        type={type}
        disabled={disabled}
        mark={mark}
        code={code}
        copyable={copyable}
        delete={del}
        underline={underline}
        strong={strong}
        italic={italic}
        className={`gm-text ${type ? `gm-text--${type}` : ''} ${className}`.trim()}
        style={getCustomStyles()}
        {...props}
      >
        {children}
      </AntText>
    );
  },

  Paragraph: ({ 
    type, 
    disabled = false, 
    mark = false, 
    code = false, 
    copyable = false, 
    delete: del = false, 
    underline = false,
    strong = false,
    italic = false,
    ellipsis = false,
    className = '',
    style = {},
    children,
    ...props 
  }) => {
    const { token } = theme.useToken();
    
    const getCustomStyles = () => {
      return {
        color: type ? undefined : token.colorText,
        ...style
      };
    };

    return (
      <AntParagraph
        type={type}
        disabled={disabled}
        mark={mark}
        code={code}
        copyable={copyable}
        delete={del}
        underline={underline}
        strong={strong}
        italic={italic}
        ellipsis={ellipsis}
        className={`gm-paragraph ${type ? `gm-paragraph--${type}` : ''} ${className}`.trim()}
        style={getCustomStyles()}
        {...props}
      >
        {children}
      </AntParagraph>
    );
  },

  Link: ({ 
    href, 
    target, 
    disabled = false,
    className = '',
    style = {},
    children,
    ...props 
  }) => {
    const { token } = theme.useToken();
    
    const getCustomStyles = () => {
      return {
        color: token.colorLink,
        ...style
      };
    };

    return (
      <AntLink
        href={href}
        target={target}
        disabled={disabled}
        className={`gm-link ${className}`.trim()}
        style={getCustomStyles()}
        {...props}
      >
        {children}
      </AntLink>
    );
  }
};

// Individual component exports
export const Title = Typography.Title;
export const Text = Typography.Text;
export const Paragraph = Typography.Paragraph;
export const Link = Typography.Link;

// Default export
export default Typography;
