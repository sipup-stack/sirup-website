export default function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="page-head">
      <div className="wrap">
        <h1>{title}</h1>
        {children && <div className="lead">{children}</div>}
      </div>
    </div>
  );
}
