import { gql } from "@apollo/client";
const GET_MEMORIES = gql`
    query getMemories{
        getMemories{
            id
            name
            stellactrum
            placement
            rarity
            thumbnail_id
            character_id
        }
    }
`

export default GET_MEMORIES