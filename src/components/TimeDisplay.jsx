export default function TimeDisplay({time}){
    const formatTime=(value)=>{
        const hrs=String(Math.floor(value/3600)).padStart(2,"0");
        const mins=String(Math.floor((value % 3600) / 60)).padStart(2, "0");
        const secs = String(value % 60).padStart(2, "0");
        return `${hrs}:${mins}:${secs}`;

    };
    return <h2 className="time">{formatTime(time)}</h2>
}
