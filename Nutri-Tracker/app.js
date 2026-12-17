
// TODO Task 1: MenuHeader component
const MenuHeader = (props) => {
  return (
    <header>
      <h1 className="app-title">Nutri-Tracker</h1>
      <span className="count">Ingredients: {props.foods.length}</span>
    </header>
  )
}

const FoodName = (props) => {
  return (
    <h3 className="food-name" >{props.name}</h3>
  )
}

const PortionSize = (props) => {
  return (
    <span className="fact">
        <h2 className="fact-title">Portion Size</h2>
        {props.portionSize}
        {/* <p className="food-porion">{props.portionSize}</p> */}
    </span>
  )
}
const Calories = (props) => {
  return (

    <span className="fact">
        <h2 className="fact-title">Calories</h2>
        <span className="food-cal">
            {props.calories}
        </span>
    </span>
  )
}
const Fat = (props) => {
  return (
    <span className="fact">
        <h2 className="fact-title">Fat</h2>
        <span className="food-fat">
            {props.fat}
        </span>
    </span>
  )
}
const Carbs = (props) => {
  return (
    <span className="fact">
        <h2 className="fact-title">Carbs</h2>
        <span className="food-carbs">
            {props.carbs}
        </span>
    </span>
  )
}
const Fibre = (props) => {
  return (
    <span className="fact">
        <h2 className="fact-title">Fibre</h2>
        <span className="food-fibre">
            {props.fibre}
        </span>
    </span>
  )
}
const Protein = (props) => {
  return (
    <span className="fact">
        <h2 className="fact-title">Protein</h2>
        <span className="food-protein">
            {props.protein}
        </span>
    </span>
  )
}
const Sodium = (props) => {
  return (
    <span className="fact">
        <h2 className="fact-title">Sodium</h2>
        <span className="food-sodium">
            {props.sodium}
        </span>
    </span>
  )
}
const FoodItem = (props) => {

  return (
    <article className="card">
        <header className="item-header">
            <FoodName name={props.name} />
            <img src={props.url} alt="Picture" height="100px" width="100px"/>
        </header>
        <div className="item-text">
            <PortionSize portionSize={props.portionSize} />
                <Calories calories={props.calories} />
                <Fat fat={props.fat} />
                <Carbs carbs={props.carbs} />
                <Fibre fibre={props.fibre} />
                <Protein protein={props.protein} />
                <Sodium sodium={props.sodium} />
        </div>
    </article>
  )
}
// TODO Task 5: ItemText component (returns a fragment)
// const ItemText = (props) => {
//   return (
//     <>
//     <span className="item-name">
//       {props.name}
//       {props.vegetarian && <span className="badge-veg">VEG</span>}
//     </span>
//     <span className="item-desc">{props.description}</span>
//     </>
//   )
// }

// TODO Task 5: Footer component
const Footer = () => {
    return(
    <footer className='footer'>
        {new Date().toDateString()}
    </footer>
  )
}

// TODO Task 1 / 3: App component
const App = (props) => {
    const [count, setCount] = React.useState(0);

    // React.useEffect(() => {
    //     function increment(){
    //         currentCount = count;
    //         setCount(count + 1)
    //     }
    //     increment();
    // },[count]);
  // Compute the number of items available
//   const ITEMS_AVAILABLE=props.items.filter(item => !item.soldOut).length
  return (
    <div className="menu">
      <MenuHeader 
        foods={props.items}
      />

        <main className="board">
            {
            props.items.map(item => 
                <FoodItem 
                    key={item.id}
                    name={item.name}
                    portionSize={item.portionSize}
                    calories={item.calories}
                    carbs={item.carbs}
                    fat={item.fat}
                    fibre={item.fibre}
                    protein={item.protein}
                    sodium={item.sodium}
                    url={item.url}
                />
            )
            }
        </main>
        {/* <button onClick={() => setCount((count) => count + 1)}>Click me</button>
        <h1 style="color: black;" >{count}</h1> */}

      <Footer 
      />
  </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
// TODO Task 1: render <App /> here, passing the menu array as a prop
root.render(<App items={foods} />);