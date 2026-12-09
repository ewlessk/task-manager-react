import Header from './Header/Header';

const Layout = ({ children }) => (
  <>
    <Header />
    <main className="app">{children}</main>
  </>
);

export default Layout;
