// shared heading block at the top of each inner page
// `intro` can be one string or an array of paragraphs
// `wide` lets the intro text run the full page width instead of a reading-width column

export default function PageIntro({ title, intro, wide = false }) {
  const paragraphs = Array.isArray(intro) ? intro : [intro];

  return (
    <section className={wide ? 'page-intro page-intro--wide' : 'page-intro'}>
      <div className="wrap">
        <h1>{title}</h1>
        {paragraphs.map((p, i) => (
          <p key={i} className="lead">{p}</p>
        ))}
      </div>
    </section>
  );
}
