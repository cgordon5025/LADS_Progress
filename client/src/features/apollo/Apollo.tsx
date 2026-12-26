import { ApolloClient, InMemoryCache, HttpLink, ApolloLink } from '@apollo/client';
import { SetContextLink } from '@apollo/client/link/context';
import { ApolloProvider } from "@apollo/client/react"
import errorLink from './errorLink';
import { relayStylePagination } from '@apollo/client/utilities';
import { map } from 'rxjs/operators';
import usePersonAuthStore from "../../pages/store/personAuthStore";


const loggerLink = new ApolloLink(
    (
        operation: ApolloLink.Operation,
        forward: ApolloLink.ForwardFunction
    ) => {
        console.log(`GraphQL Request: ${operation.operationName}`);

        return forward(operation).pipe(
            map((response: ApolloLink.Result) => {
                console.log(
                    `GraphQL Response: ${operation.operationName}`,
                    response
                );

                return response;
            })
        );
    }
);
function Apollo({ children }: any) {
    const personalAccessToken = usePersonAuthStore((state) => state.access_token);
    const httpLink = new HttpLink({
        uri: `${import.meta.env.VITE_API_URL}/graphql`,
    });
    console.log("VITE ENV:", import.meta.env);
    console.log("API URL:", import.meta.env.VITE_API_URL);
    console.log("qeurying to : ", httpLink, "and this is the window thinkk", window.__env?.API_URL)
    const authLink = new SetContextLink((prevContext) => {
        const authToken = personalAccessToken;

        return {
            headers: {
                ...prevContext.headers,
                Authorization: authToken
                    ? `Bearer ${authToken}`
                    : "",
            },
        };
    });

    const links = ApolloLink.from([loggerLink, errorLink, authLink.concat(httpLink)]);

    const apolloClient = new ApolloClient({
        link: links,
        devtools: {
            enabled: true
        },
        cache: new InMemoryCache({
            typePolicies: {
                Query: {
                    fields: {
                        memories: relayStylePagination(),
                    }
                }
            }
        })
    })
    return (
        <ApolloProvider client={apolloClient}>
            {children}
        </ApolloProvider>
    )
}

export default Apollo;
