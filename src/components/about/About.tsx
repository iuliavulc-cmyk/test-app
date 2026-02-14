import { useNavigate } from "react-router";
import Button from "@mui/material/Button";


const About = () => {
    const navigate = useNavigate();
    const handleOnClick = () => {
        navigate("/home");
    }
    return (
        <>
        <h2>Welcome to the About Page!</h2>
        <Button variant="contained" color="primary" onClick={handleOnClick}>
            Go to Home
        </Button>
        </>
    );
}   

export default About;