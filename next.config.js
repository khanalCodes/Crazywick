module.exports = {
  turbopack: { root: __dirname },
  async redirects() {
    return [
      { source: "/predictions/:id", destination: "/articles/prediction-:id", permanent: true },
      { source: "/predictions", destination: "/articles?c=PREDICTION", permanent: true },
    ]
  },
}