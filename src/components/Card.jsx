import React from 'react'

const Card = (props) => {
  return (
    <div>
        <h1 data-ns-test="project-name">{props.projectName}</h1>
        <h6 data-ns-test="project-description">
            {props.description}
        </h6>
    </div>
  )
}

export default Card
