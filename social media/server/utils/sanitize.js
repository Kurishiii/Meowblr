const sanitizeHtml = require('sanitize-html');

// Sanitize user HTML for profile customization
const sanitizeUserHTML = (dirty) => {
  if (!dirty) return '';

  return sanitizeHtml(dirty, {
    allowedTags: [
      'div', 'span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'a', 'img', 'ul', 'ol', 'li', 'br', 'strong', 'em', 'u', 'i', 'b',
      'table', 'tr', 'td', 'th', 'thead', 'tbody', 'tfoot',
      'blockquote', 'pre', 'code', 'hr', 'marquee',
      'center', 'font', 'small', 'big', 'sub', 'sup',
      'section', 'article', 'header', 'footer', 'aside', 'nav',
      'figure', 'figcaption', 'details', 'summary'
    ],
    allowedAttributes: {
      'a': ['href', 'target', 'rel', 'title'],
      'img': ['src', 'alt', 'width', 'height', 'title', 'loading'],
      'div': ['class', 'id', 'style', 'data-*'],
      'span': ['class', 'id', 'style', 'data-*'],
      'p': ['class', 'id', 'style'],
      'h1': ['class', 'id', 'style'],
      'h2': ['class', 'id', 'style'],
      'h3': ['class', 'id', 'style'],
      'h4': ['class', 'id', 'style'],
      'h5': ['class', 'id', 'style'],
      'h6': ['class', 'id', 'style'],
      'ul': ['class', 'id', 'style'],
      'ol': ['class', 'id', 'style', 'start', 'type'],
      'li': ['class', 'id', 'style'],
      'table': ['class', 'id', 'style', 'border', 'cellpadding', 'cellspacing'],
      'tr': ['class', 'id', 'style'],
      'td': ['class', 'id', 'style', 'colspan', 'rowspan'],
      'th': ['class', 'id', 'style', 'colspan', 'rowspan'],
      'marquee': ['direction', 'behavior', 'scrollamount', 'class', 'style'],
      'font': ['color', 'size', 'face'],
      'blockquote': ['class', 'id', 'style', 'cite'],
      'pre': ['class', 'id', 'style'],
      'code': ['class', 'id', 'style'],
      '*': ['class', 'id']
    },
    allowedStyles: {
      '*': {
        'color': [/^#[0-9a-fA-F]{3,6}$/, /^rgb\(/, /^rgba\(/, /^[a-zA-Z]+$/],
        'background': [/.*/],
        'background-color': [/^#[0-9a-fA-F]{3,6}$/, /^rgb\(/, /^rgba\(/, /^transparent$/, /^[a-zA-Z]+$/],
        'background-image': [/^url\(.*\)$/, /^linear-gradient\(/, /^radial-gradient\(/, /^none$/],
        'font-size': [/^\d+(?:px|em|rem|%|pt|vh|vw)$/],
        'font-family': [/.*/],
        'font-weight': [/^\d+$/, /^bold$/, /^normal$/, /^lighter$/, /^bolder$/],
        'font-style': [/^normal$/, /^italic$/, /^oblique$/],
        'text-align': [/^(?:left|right|center|justify)$/],
        'text-decoration': [/^(?:none|underline|overline|line-through).*$/],
        'text-shadow': [/.*/],
        'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/],
        'line-height': [/^\d+(?:px|em|rem|%)?$/, /^normal$/],
        'letter-spacing': [/^-?\d+(?:px|em|rem)?$/, /^normal$/],
        'margin': [/^-?\d+(?:px|em|rem|%|auto| )+$/],
        'margin-top': [/^-?\d+(?:px|em|rem|%|auto)$/],
        'margin-right': [/^-?\d+(?:px|em|rem|%|auto)$/],
        'margin-bottom': [/^-?\d+(?:px|em|rem|%|auto)$/],
        'margin-left': [/^-?\d+(?:px|em|rem|%|auto)$/],
        'padding': [/^\d+(?:px|em|rem|%| )+$/],
        'padding-top': [/^\d+(?:px|em|rem|%)$/],
        'padding-right': [/^\d+(?:px|em|rem|%)$/],
        'padding-bottom': [/^\d+(?:px|em|rem|%)$/],
        'padding-left': [/^\d+(?:px|em|rem|%)$/],
        'border': [/.*/],
        'border-radius': [/^\d+(?:px|em|rem|%)(?:\s+\d+(?:px|em|rem|%))*$/],
        'border-color': [/^#[0-9a-fA-F]{3,6}$/, /^rgb\(/, /^rgba\(/, /^[a-zA-Z]+$/],
        'border-width': [/^\d+(?:px|em|rem)$/],
        'border-style': [/^(?:none|solid|dashed|dotted|double|groove|ridge|inset|outset)$/],
        'width': [/^\d+(?:px|em|rem|%|vw|vh|auto)$/],
        'height': [/^\d+(?:px|em|rem|%|vw|vh|auto)$/],
        'max-width': [/^\d+(?:px|em|rem|%|vw|vh|none)$/],
        'max-height': [/^\d+(?:px|em|rem|%|vw|vh|none)$/],
        'min-width': [/^\d+(?:px|em|rem|%|vw|vh)$/],
        'min-height': [/^\d+(?:px|em|rem|%|vw|vh)$/],
        'display': [/^(?:block|inline|inline-block|flex|grid|none|table|table-cell|table-row)$/],
        'flex': [/.*/],
        'flex-direction': [/^(?:row|column|row-reverse|column-reverse)$/],
        'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/],
        'justify-content': [/^(?:flex-start|flex-end|center|space-between|space-around|space-evenly)$/],
        'align-items': [/^(?:flex-start|flex-end|center|stretch|baseline)$/],
        'gap': [/^\d+(?:px|em|rem|%)(?:\s+\d+(?:px|em|rem|%))?$/],
        'grid': [/.*/],
        'grid-template-columns': [/.*/],
        'grid-template-rows': [/.*/],
        'position': [/^(?:static|relative|absolute|fixed|sticky)$/],
        'top': [/^-?\d+(?:px|em|rem|%|auto)$/],
        'right': [/^-?\d+(?:px|em|rem|%|auto)$/],
        'bottom': [/^-?\d+(?:px|em|rem|%|auto)$/],
        'left': [/^-?\d+(?:px|em|rem|%|auto)$/],
        'z-index': [/^-?\d+$/, /^auto$/],
        'overflow': [/^(?:visible|hidden|scroll|auto)$/],
        'overflow-x': [/^(?:visible|hidden|scroll|auto)$/],
        'overflow-y': [/^(?:visible|hidden|scroll|auto)$/],
        'opacity': [/^(?:0|1|0?\.\d+)$/],
        'visibility': [/^(?:visible|hidden|collapse)$/],
        'box-shadow': [/.*/],
        'transform': [/.*/],
        'transition': [/.*/],
        'animation': [/.*/],
        'filter': [/.*/],
        'object-fit': [/^(?:fill|contain|cover|none|scale-down)$/],
        'cursor': [/.*/],
        'float': [/^(?:left|right|none)$/],
        'clear': [/^(?:left|right|both|none)$/],
        'vertical-align': [/^(?:baseline|sub|super|top|text-top|middle|bottom|text-bottom)$/, /^-?\d+(?:px|em|rem|%)$/]
      }
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: {
      img: ['http', 'https', 'data']
    },
    transformTags: {
      'a': (tagName, attribs) => {
        return {
          tagName: 'a',
          attribs: {
            ...attribs,
            target: '_blank',
            rel: 'noopener noreferrer nofollow'
          }
        };
      }
    }
  });
};

// Sanitize CSS (basic validation)
const sanitizeUserCSS = (css) => {
  if (!css) return '';

  // Remove any potential JavaScript injections
  let sanitized = css
    // Remove JavaScript URLs
    .replace(/javascript:/gi, '')
    // Remove expression()
    .replace(/expression\s*\(/gi, '')
    // Remove behavior
    .replace(/behavior\s*:/gi, '')
    // Remove -moz-binding
    .replace(/-moz-binding\s*:/gi, '')
    // Remove @import
    .replace(/@import/gi, '')
    // Remove @charset
    .replace(/@charset/gi, '');

  return sanitized;
};

// Sanitize post content
const sanitizePostContent = (content) => {
  if (!content) return '';

  return sanitizeHtml(content, {
    allowedTags: [
      'p', 'br', 'strong', 'em', 'u', 'i', 'b',
      'a', 'ul', 'ol', 'li', 'blockquote', 'code'
    ],
    allowedAttributes: {
      'a': ['href', 'target', 'rel']
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    transformTags: {
      'a': (tagName, attribs) => {
        return {
          tagName: 'a',
          attribs: {
            ...attribs,
            target: '_blank',
            rel: 'noopener noreferrer nofollow'
          }
        };
      }
    }
  });
};

module.exports = {
  sanitizeUserHTML,
  sanitizeUserCSS,
  sanitizePostContent
};
