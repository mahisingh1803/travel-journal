import marker from "../marker.png";
export default function Entry(props){
    return(
        <article className="journal-entry">
            
        <div className="main-image-container">
           <img className="main-image" 
           src={props.entry.img.src} 
           alt={props.entry.img.alt}
           />
            </div>

            <div className="body-content">
            <div className="location">
            <img className="marker-img" src={marker} alt="marker"/>
                <span className="place">{props.entry.country}</span>
                <a className="addresse" href={props.entry.googleMapsLink}>View on Google Maps</a>
            </div>
             <h2>{props.entry.title}</h2>
             <h2>{props.entry.dates}</h2>
             <p>{props.entry.text}</p>
              
            </div>

           
        </article>
    )
}