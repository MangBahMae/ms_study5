import lions from './data/lions'
import ControlPanel from './components/ControlPanel'
import CardGrid from './components/CardGrid'
import InfoList from './components/InfoList'

function App() {
  return (
    <div>
      <ControlPanel total={lions.length} />
      <CardGrid lions={lions} />
      <hr />
      <hr />
      <InfoList lions={lions} />
    </div>
  )
}

export default App