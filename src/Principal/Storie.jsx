export default function Storie(props) {
    return (
        <div className="storie">
            <div className="img-storie">
                <img src={props.profileImage} alt="Storie" loading="lazy"/>
            </div>
            <span>{props.username}</span>
        </div>
    );
}