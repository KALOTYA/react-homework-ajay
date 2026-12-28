
type FooterProps = {
    companyName: string,
}



export const Footer = (props: FooterProps) => {
    const year = new Date().getFullYear();
    
    return (
        <footer className="bg-white text-gray-600 text-center p-6 mt-8 border-t border-gray-200">
            <p> © {year} {props.companyName}</p>
        </footer>
    )
}