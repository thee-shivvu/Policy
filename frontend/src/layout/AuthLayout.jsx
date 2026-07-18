
function AuthLayout({ children }) {
  return (
    <div>
      <main>
        <section className="flex justify-center items-center h-screen">
          {children}
        </section>
      </main>
    </div>
  )
}

export default AuthLayout;