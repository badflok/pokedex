import Header from  './Header';
import SideBar from './SideBar';
import { Outlet } from 'react-router';

const Page = ()=>{
    return(
        <section className="page">
            <SideBar />
            <section className="page-right">
                <Header />
                <div className="page-content">
                    <Outlet/>
                </div>
            </section>
        </section>
    );
}

export default Page;