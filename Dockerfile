# FROM baseImage
# downlaod latest version of node
FROM node

# setting working directory for container (optional step)
# all command will be executed inside this directory
WORKDIR /app

# COPY . .
# 1st dot is source from where to copy all files and folders
# 2nd dot is destination where all files will be copied

# COPY package.json /app/
# COPY server.js /app/

COPY . /app/

# Compile time command (builds the image)
# all dependencies will be installed from package.json
# RUN npm install

ARG NODE_ENV
RUN if [ "${NODE_ENV}" = "development" ]; \
then npm install; \
else npm install --only=production; \
fi

# EXPOSE port 3000
# ENV PORT 3000
# EXPOSE ${PORT}

# runs this command when we start container
CMD ["node", "server.js"]

# runs the container
# CMD ["node", "server.js"]
# CMD ["nodemon", "server.js"]
# CMD ["npm", "start"]
