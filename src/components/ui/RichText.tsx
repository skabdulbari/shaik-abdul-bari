import { Fragment } from 'react';

/**
 * Turns "**bold**" markers inside a plain string into <b> tags.
 * Lets the data files stay simple text while keeping your highlighted words.
 */
export default function RichText({ text }: { text: string }) {
  const parts = text.split('**');
  return (
    <>
      {parts.map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}
