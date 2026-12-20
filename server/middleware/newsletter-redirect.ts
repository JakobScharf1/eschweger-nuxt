export default defineEventHandler((event) => {
  if (getRequestURL(event).pathname === '/newsletter') {
    return sendRedirect(event, '/newsletter/', 308)
  }
})
