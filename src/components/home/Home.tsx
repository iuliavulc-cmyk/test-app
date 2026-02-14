import { useNavigate } from "react-router";
import Button from "@mui/material/Button";
import Activities from "../activities/Activities";
import { useEffect } from "react";
import { useDispatch, useSelector } from 'react-redux'
import { activitiesSelector } from "../activities/logic/selectors";
import { loadActivitiesRequest } from "../activities/logic/actions";

const Home = () => {
    const navigate = useNavigate();
     const dispatch = useDispatch()
     const data = useSelector(activitiesSelector)

    const handleOnClick = () => {
        navigate("/about");
    }

    useEffect(() => {
        dispatch(loadActivitiesRequest())
    }, [dispatch]);

    return (
        <>
        <h2>Welcome to the Home Page!</h2>
        <Activities activities={data?.activities || []} />
        <Button variant="contained" color="primary" onClick={handleOnClick}>
            Go to About
        </Button>
        </> 
    );

}

export default Home;