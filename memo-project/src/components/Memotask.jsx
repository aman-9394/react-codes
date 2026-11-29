import React, { memo } from 'react';

function Memotask(props) {
    console.log("helo memo");


    return (
        <div>Memotask
            <p>{props.value}</p>
        </div>

    )
}

// export default Memotask
// export default React.memo(Memotask)
export default memo(Memotask)
