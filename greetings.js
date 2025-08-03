export function sayHello(name = 'Guest') {
  const message = `Hello, ${name}`;
  return { message }; // short object syntax
}