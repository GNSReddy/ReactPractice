type SectionProps = {
    id: string;
    icon: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

function Section({ id, icon, title, description, children }: SectionProps) {
return (
    <div id={id}>
        <svg className="icon" role="presentation" aria-hidden="true">
            <use href={`/icons.svg#${icon}`}></use>
        </svg>
        <h2>{title}</h2>
        <p>{description}</p>
        <ul>{children}</ul>
        <p>
            Right Box
        </p>
        <p>
            Left Box
        </p>
    </div>
);
}