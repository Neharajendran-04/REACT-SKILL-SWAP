import React from 'react'

function PersonCard({ person, index }) {
  return (
    <article className={`person-card ${index === 0
        ? 'person-white'
        : index === 1
          ? 'person-coral'
          : 'person-sand'
      }`}>

      <div className="person-top">
        <div className="avatar avatar-teal">
          {person.name[0]}
        </div>
        <span className="match-badge">
          Match
        </span>
      </div>

      <h3>
        {person.name}
      </h3>

      <p className="person-location">
        {person.location}
      </p>


      <div className="swap-box">
        <div>
          <small>
            Teaches
          </small>

          <strong>
            {person.skillsToTeach?.map(skill => skill.name).join(', ')}
          </strong>
        </div>


        <span aria-hidden="true">
          ↔
        </span>
        <div>
          <small>
            Wants
          </small>

          <strong>
            {person.skillsToLearn.join(',')}
          </strong>
        </div>
      </div>

      <button
        type="button"
        className="person-btn"
      >
        View {person.name}'s profile
      </button>
    </article>
  )
}

export default PersonCard
