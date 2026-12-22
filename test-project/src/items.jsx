function Item({name, isPacked}){
    if(isPacked){
       return(<li>
            {isPacked ? name + '✅' : name}
       </li>);
    }
    
}

export default function PackingList(){
    return(
        <section>
            <h1>
                Ara's Ride Packing List
            </h1>
            <ul>
                <Item
                    isPacked={true}
                    name = "Space suit"
                />
                <Item
                    isPacked={true}
                    name = "Helmet with a golden leaf"
                />
                <Item
                    isPacked={false}
                    name = "Photo of Tom"
                />
            </ul>
        </section>
    );
}