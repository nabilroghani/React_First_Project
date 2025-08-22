import "./cards.css"
export default function Cards({skill, des, img}){

    return(
            <div className="card">
                <img src={img} alt="" />
                <h1>{skill}</h1>
                <h3>Experience: {des}</h3>
            </div>
            
    )
}