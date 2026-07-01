type EmptyProps = {
    title: string,
    buttonText: string,
    buttonAction: () => void
}

export default function Empty({
    title,
    buttonText,
    buttonAction
}: EmptyProps) {
    
    return (
        <div>
            Empty
            <span>{title}</span>
            <button onClick={buttonAction}>
            <span>{buttonText}</span>
            </button>
        </div>
    )
}