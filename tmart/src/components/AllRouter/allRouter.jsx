import { useRoutes } from "react-router-dom"

import { allRouter } from "../../router/index"

export default function AllRouter() {
    const routes = useRoutes(allRouter);
    return (
        <>
            {routes}
        </>
    )
}