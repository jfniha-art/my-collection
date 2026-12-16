// TODO: write your own name and student ID here
const studentName = 'YOUR NAME'
const studentId = 'YOUR STUDENT ID'

function About() {
  return (
    <section className="panel">
      <h1>About</h1>
      <p><strong>Name:</strong> {studentName}</p>
      <p><strong>Student ID:</strong> {studentId}</p>
      <p><strong>Topic:</strong> Favourite Movies Collection</p>
      <p>I chose this topic because I enjoy movies and like remembering the ones that stayed with me.</p>
    </section>
  )
}

export default About
