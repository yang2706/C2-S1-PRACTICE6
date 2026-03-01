import React from "react";

function Score({ prop }) {
  
  return (
    <tr>
      <td>{prop.firstName}</td>
      <td>{prop.lastName}</td>
      <td className={prop.score < 50 ? "warning" : ""}>
        {prop.score}
      </td>
    </tr>
  );
}

export default Score;