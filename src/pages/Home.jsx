import Hero from '../components/Hero/Hero';
import Welcome from '../components/Welcome/Welcome';
import ServiceTimes from '../components/ServiceTimes/ServiceTimes';
import Ministries from '../components/Ministries/Ministries';
import Events from '../components/Events/Events';

const Home = () => {
    return (
        <main>
            <Hero />
            <Welcome />
            <ServiceTimes />
            <Ministries />
            <Events />
        </main>
    );
};

export default Home;
