import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import PlantsCard from '../Components/PlantsCard';
import { useLoaderData } from 'react-router';

const Home = () => {
    const plantsData = useLoaderData();
    const plants = plantsData.plants;
    
    // const [plants, setPlants] = useState([]);
    // useEffect(() => {
    //     fetch('https://openapi.programming-hero.com/api/plants')
    //         .then(res => res.json())
    //         .then(data => setPlants(data.plants));
    // }, [])

    return (
        <div>
            <h1>Total Plants Card:{plants.length}</h1>
            <div className='grid grid-cols-3 gap-5 px-10'>
                {
                    plants.map(plant=> <PlantsCard key={plant.id} plant={plant}></PlantsCard>)
                }
            </div>
        </div>
    );
};

export default Home;