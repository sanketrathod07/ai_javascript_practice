// import { useContext } from "react"
// import { UserContext } from "../store/UserContext"

import { useDispatch, useSelector } from "react-redux"
import { decrement, increment } from "../store/countSlice";

const User = () => {
    // const userData = useContext(UserContext);
    const dispatch = useDispatch();
    const count = useSelector((state) => state.counter.value);


    return (
        <div>
            {count}
            <button onClick={() => dispatch(increment())}>
                +
            </button>
            <button onClick={() => dispatch(decrement())}>
                -
            </button>
        </div>

    )
}

export default User