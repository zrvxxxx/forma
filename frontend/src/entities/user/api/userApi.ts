const userApi = {
  async me(options: RequestInit) {
    return await fetch(`${process.env.API_URL}/users/me`, options)
  },
}

export default userApi
