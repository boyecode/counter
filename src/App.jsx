import Invisible from './Invisible'
import Counter from './Counter'
import LoadingEffect from './LoadingEffect'
import SetChange from './stateChange'
import InputFocus from './Useref'

const App = () => {
  return (
    <>
      <Counter />
      <Invisible />
      <LoadingEffect/>
      <SetChange />
      <InputFocus/>
    </>
  )
}

export default App