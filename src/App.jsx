import { useState } from "react"

function App() {

const [team, setTeam] = useState([]);
const [money, setMoney] = useState(100);

const [zombieFighters, setZombieFighters] = useState(  [
  {
    id: 1,
    name: 'Survivor',
    price: 12,
    strength: 6,
    agility: 4,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
  },
])

  function handleAddClick(fighter) {
    if(money<fighter.price){console.log('you dont have enough money');
    return;
    }
    console.log(team)
    console.log(fighter)
    setTeam([...team, fighter]);

    setZombieFighters(zombieFighters.filter((keepfighter) => keepfighter.id !== fighter.id));
    setMoney(money - fighter.price);
  }
  const totalStrength = team.reduce((sum, fighter) => {return sum + fighter.strength;}, 0);
  const totalAgility = team.reduce((sum, fighter) => {return sum + fighter.agility;}, 0);

function handleRemoveFighter(fighter) {

   const updatedTeam = team.filter((rmFighter) => rmFighter.id !== fighter.id);
    setTeam(updatedTeam);

    setZombieFighters([...zombieFighters, fighter]);
    setMoney(money + fighter.price);
  }


  return (
    <>
      <h1>Zombi list</h1>
      <h2>Money: {money}</h2>
      <h2>Total Strength: {totalStrength}</h2>
      <h2>Total Agility: {totalAgility}</h2>

      <ul>
      {zombieFighters.map((fighter)=>{
        return(
        <li>
          <img src={fighter.img} alt={fighter.name} />
          <h3>{fighter.name}</h3>
          <p>price:{fighter.price}</p>
          <p>strength:{fighter.strength}</p>
          <p>agility:{fighter.agility}</p>
          <button onClick={() => handleAddClick(fighter)}>Add</button>
        </li>
      )})}
      </ul>



      <h1>TEAM</h1>

      {team.length===0?(<p>Pick some team members!</p>):(
      <ul>

        {team.map((fighter)=>
          <li key={fighter.id}>
             <img src={fighter.img} alt={fighter.name} />
              <h3>{fighter.name}</h3>
              <p>price: {fighter.price}</p>
              <p>strength: {fighter.strength}</p>
              <p>agility: {fighter.agility}</p>
              <button onClick={() => handleRemoveFighter(fighter)}>remove</button>
                  
            </li>
        )}
      </ul>

        )}

    </>
  )
}

export default App
