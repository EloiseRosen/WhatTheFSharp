export function validSlide(examples, lang, number) {
  return typeof lang === 'string' && Object.hasOwn(examples, lang) &&
    /^[1-9][0-9]*$/.test(number) && Number(number) <= examples[lang].length;
}
