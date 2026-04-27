export default function ListItem(props) {
    return (
        <li><span className="icone">{props.icone}</span> <span className="menu">{props.texto}</span></li>
    );
}