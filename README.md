## This is my personal portfolio website!

## Deploy Docker Image For Github Stats
docker run -d -p 4999:3000 \
--name github-activity-graph \
--restart unless-stopped \
-e PAT_1=$GITHUB_TOKEN \
registry.xenstack.dev/github-activity-graph:latest

## Run On Server From Docker Image
docker run -d \
-p 3000:3000 \
--name portfolio \
--restart unless-stopped \
registry.xenstack.dev/portfolio:latest