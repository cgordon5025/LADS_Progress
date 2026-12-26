import { useQuery } from "@apollo/client/react";
import { Box } from "@mui/material";
import { GET_MEMORIES } from "../features/graphQL";
import { useEffect } from "react";

function DashBoardPage() {
    const { data, loading } = useQuery(GET_MEMORIES)
    useEffect(() => {
        console.log("the data: ", data)
    }, [data])
    return (
        <Box>This is the dashboard yay</Box>
    )
}

export default DashBoardPage