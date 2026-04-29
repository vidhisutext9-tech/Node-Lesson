const SectionHeading = ({ eyebrow, title, description, action }) => (
  <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-black tracking-tight text-slate-950">{title}</h2>
      {description ? <p className="mt-2 text-sm text-slate-600">{description}</p> : null}
    </div>
    {action}
  </div>
);

export default SectionHeading;
