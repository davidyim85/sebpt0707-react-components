

//cannot do it here
const Founders = (props ) => {
    
    const founders = [
        { name: 'Elizabeth Holmes', title: 'Blood queen', subtitle: 'CEO'},
        { name: 'Sam Bankman-Fried', title: '1st Crypto Bro', subtitle: 'CFO'},
        { name: 'Trevor Milton', title: 'Trucker', subtitle: 'CTO'},
    ];

 
    return (
        <>
            <h2>{props.title}</h2>
            <ul>
                {founders.map((founder, index) => {
                    console.log(founder, index)
                    return <Founder name={founder.name} title={founder.title} key={index} subtitle={founder.subtitle}/>
                })}
            </ul>
        </>
    )
}

export default Founders;


const Founder = (props) => {
    // console.log('log from Founder', props)

    //destructuing props!!!!
    const {
        name, title, subtitle
    } = props;
 
    return (
        <li>
            <h3>{name}</h3>
            <p>{title}</p>
            <p>{subtitle}</p>
        </li>
    )
}