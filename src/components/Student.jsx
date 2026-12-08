// import './Student.css'

const styles = {
  studentCard: {
    textAlign: 'center',
    boxShadow: 'rgba(0, 0, 0, 0.16) 0px 1px 4px',
    width: 'max-content',
    margin: '20px auto',
    padding: '20px',
    background: 'white',
    borderRadius: '10px',
  },
  graduatedBadge: {
    background: 'green', 
    color: 'white',
    padding: '5px',
    borderRadius: '20px',
    opacity: 0.5,
  },
  notGraduatedBadge: {
    background: 'red',
    color: 'white',
    padding: '5px',
    borderRadius: '20px',
    opacity: 0.5,
  },
}

function Student({ name, email, profileImg, hasGraduated }) {
  let badge
  if(hasGraduated) {
    badge = <p style={styles.graduatedBadge}>GRADUATED</p>
  } else {
    badge = <p style={styles.notGraduatedBadge}>NOT GRADUATED</p>
  }
  
  return (
    <div style={styles.studentCard}>
      <img src={profileImg} width={250} style={{ borderRadius: '10px' }} />
      <h2>{name}</h2>
      <p>{email}</p>
      <button>View profile</button>

      {/* {hasGraduated && (<p style={styles.graduatedBadge}>GRADUATED</p>)} */}

      {/* {hasGraduated
        ? (<p style={styles.graduatedBadge}>GRADUATED</p>)
        : (<p style={styles.notGraduatedBadge}>NOT GRADUATED</p>)
      } */}

      {badge}
    </div>
  )
}

export default Student