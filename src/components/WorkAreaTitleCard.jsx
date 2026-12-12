
const WorkAreaTitleCard = ({ title, heading, description }) => {
    return (
        <div className="card mb-5 mx-2 to-fade-in">
            <div className="p-5 px-16 lg:grid lg:grid-cols-4 items-center gap-10">
                <div className="Title-9999 col-span-1 text-6xl border-r-4 border-pink-100">
                    <h2>{title}{heading && <span className="sr-only"> - {heading}</span>}</h2>
                </div>
                <div className="md:col-span-3 py-3">
                    {/* Columnas CSS: el texto fluye entero y se reparte parejo, sin cortes forzados */}
                    <p className="wa-card-description text-slate-600 md:columns-3 md:gap-12">{description}</p>
                    <div className="wa-dots md:w-1/3" aria-hidden="true" />
                </div>
            </div>
        </div>
    )
}

export default WorkAreaTitleCard;
