# Context API 

we can pass the data directly to any component by avoiding props drilling.

## Steps:
1. Create a context
```
const userContext = createContext()
```

2. Provider
```
<userContext().Provider value={state or updateState or function which you want to pass}
{children}
</userContext.Provider>
```

3. Use context
```
use the data in the component by applying useContext() Hook
```

4. Wrap the component inside the provider

# React Interview questions / important exam questions
1. virtual dom - reconcilation and difing algorithm
2. single page application and why react spa?
3. jsx and babel
4. what is one way data binding?
5. explain state and props.d/b state and props 
6. life cycle methods : mounting, updating and unmounting
7. how to manage a state in react by using usestate hook? eg.
8. how useeffect hook replace life cycle method. 
how to fetch api in use effect?
9. create two counter button when you click on the first button the pop up should appear every time.
when u clickon the second button the pop up will not appear only the counter will increase. 
10. how to perform routing in react. create 4 pages and perform routing. 
11. explain form handling in react. synthetic event. prevent default. display the data.
12. what are the disadvantages pf props drilling. how to overcome it in react. 
13. explain context api and how to pass data by using context api.
 