import Tag from "./Tag";
export default function ProfileCard({name, role,bio,imageUrl,tagList}){
    return(<div className="profile-card">
        <img src={imageUrl} alt={name} />
            <h2>{name}</h2>
            <p>{role}</p>
            <p>{bio}</p>
            <div className="tagList">
                {tagList.map(tag =>(
                    <Tag label={tag} key={tag} />
                ))}
            </div>
    </div>);   
}