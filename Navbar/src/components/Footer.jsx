import { IoCallSharp } from "react-icons/io5";
import { MdPlace } from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";
import FooterContact from "../API/FooterContact.json"



export const Footer = () => {

    const IconMap =  {
        MdPlace :<MdPlace />,
        IoCallSharp: <IoCallSharp/>,
        TbMailPlus: <TbMailPlus/>

    }

    return (
        <footer className="footer-section">
            <div className="container">
                <div className="grid grid-three-cols">

                    {
                        FooterContact.map((currData) => {
                            const{icon,title,details} = currData;
                            return (
                                <>
                                    <div className="footer-contact">
                                        <div className="icon">
                                            {IconMap[icon]}
                                        </div>
                                        <div className="footer-contact-text">
                                            <p>{title}</p>
                                            <p>{details}</p>
                                        </div>
                                    </div>

                                </>
                            )
                        })
                    }

                </div>
            </div>
        </footer>
    )
}