const {ApolloServer} = require('@apollo/server')
const {startStandaloneServer} = require('@apollo/server/standalone')
const db = require('./db')
const typeDefs = require('./schema')
const resolvers = {
  Query: {
    games: () => db.games,
    game: (_, args) => db.games.find((g) => g.id === args.id),

    authors: () => db.authors,
    author: (_, args) => db.authors.find((a) => a.id === args.id),

    reviews: () => db.reviews,
    review: (_, args) => db.reviews.find((r) => r.id === args.id),
  },

  Game: {
    reviews: (parent) => db.reviews.filter((r) => r.game_id === parent.id),
  },

  Author: {
    reviews: (parent) => db.reviews.filter((r) => r.author_id === parent.id),
  },

  Review: {
    author: (parent) => db.authors.find((a) => a.id === parent.author_id),
    game: (parent) => db.games.find((g) => g.id === parent.game_id),
  },
  Mutation:{
    deleteGame(_,args){
        db.games = db.games.filter((g)=>g.id!==args.id)
        return db.games
    },
     addGame(_,args){
        let game = {
            ...args.game,
            id:Math.floor(Math.random()*10000).toString()
        }
        db.games.push(game)
        return game
    },
    updateGame(_,args){
        db.games = db.games.map((g)=>{
            if(g.id===args.id){
                return {...g,...args.edits}
            }
            return g
        })

        return db.games.find((g)=>g.id===args.id)
    }
  }
};
const server = new ApolloServer({
   typeDefs,
   resolvers
})

const {url} = startStandaloneServer(server,{
    listen:4000
})

console.log("server ready at port 4000")