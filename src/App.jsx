import './App.css'
import Section1 from './components/Section1'

function App() {
  return (
    <div>
      <h1 className='test'>We are learning React.js</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui, esse sequi. Molestiae officiis repellat illo itaque veniam recusandae eveniet, quisquam nemo excepturi soluta ipsum tempore deserunt iste similique ratione repudiandae sunt corporis non impedit animi consequuntur qui eaque ea illum! Sunt ipsa autem minus, ullam voluptate distinctio perferendis quas consequatur.</p>

      <Section1 rank={1} title="HTML"/>
      <Section1 rank={2} title="CSS"/>
      <Section1 rank={3} title="JavaScript"/>
      <Section1 rank={4} title="React.js"/>
      <Section1 rank={5} title="Node.js"/>
    </div>
  )
}

export default App
