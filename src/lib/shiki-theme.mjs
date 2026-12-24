// Code theme for "Swiss Index": same palette as the --code-* tokens in global.css.
const ink = '#111111', kw = '#1F5C43', str = '#8A4B08', fn = '#1B3F8C', ty = '#6B2D7A', cm = '#6A6A62';
export default {
  name: 'swiss-index',
  type: 'light',
  colors: { 'editor.background': '#F1F1EB', 'editor.foreground': ink },
  settings: [
    { settings: { foreground: ink, background: '#F1F1EB' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: cm, fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'constant.language', 'entity.name.tag', 'support.type.property-name.json', 'entity.name.tag.yaml'], settings: { foreground: kw, fontStyle: 'bold' } },
    { scope: ['string', 'string.quoted', 'constant.numeric', 'constant.character.escape', 'markup.inserted'], settings: { foreground: str } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call', 'variable.function'], settings: { foreground: fn } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class', 'storage.type.annotation', 'meta.annotation', 'entity.name.type.annotation'], settings: { foreground: ty } },
    { scope: ['entity.other.attribute-name'], settings: { foreground: fn } },
    { scope: ['punctuation', 'meta.brace'], settings: { foreground: '#3A3A36' } },
  ],
};
