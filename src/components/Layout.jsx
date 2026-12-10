import Header from './Header/Header';

const Layout = ({ children, totalTasks }) => (
  <>
    <Header totalTasks={totalTasks} />
    <main className="app">{children}</main>
  </>
);

export default Layout;
