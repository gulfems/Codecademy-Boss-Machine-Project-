const {
    createMeeting,
    getAllFromDatabase,
    getFromDatabaseById,
    addToDatabase,
    updateInstanceInDatabase,
    deleteFromDatabasebyId,
    deleteAllFromDatabase
} = require('./db.js');

const express = require('express');
const apiRouter = express.Router();

//handling minion requests
apiRouter.get('/minions', (req, res, next) => {
    const minions = getAllFromDatabase('minions');
    res.send(minions);
});

apiRouter.post('/minions', (req, res, next) => {
    const newMinion = addToDatabase('minions', req.body);
    res.status(201).send(newMinion);
});

apiRouter.get('/minions/:minionId', (req, res, next) => {
    const minionSelected = getFromDatabaseById('minions', req.params.minionId);
    if (minionSelected) {
        res.status(200).send(minionSelected);
    } else {
        res.status(404).send();
    }

});

apiRouter.put('/minions/:minionId', (req, res, next) => {
    const minionToUpdate = getFromDatabaseById('minions', req.params.minionId);
    if (minionToUpdate) {
        req.body.id = req.params.minionId;
        const newVersion = updateInstanceInDatabase('minions', req.body);
        res.status(200).send(newVersion);
    } else {
        res.status(404).send();
    }
});

apiRouter.delete('/minions/:minionId', (req, res, next) => {
    const minionToDelete = getFromDatabaseById('minions', req.params.minionId);
    if (minionToDelete) {
        deleteFromDatabasebyId('minions', req.params.minionId);
        res.status(204).send();
    } else {
        res.status(404).send();
    }
});

//handling ideas requests
apiRouter.get('/ideas', (req, res, next) => {
    const ideas = getAllFromDatabase('ideas');
    res.send(ideas);
});

apiRouter.post('/ideas', (req, res, next) => {
    const newIdea = addToDatabase('ideas', req.body);
    res.status(201).send(newIdea);
});

apiRouter.get('/ideas/:ideaId', (req, res, next) => {
    const ideaSelected = getFromDatabaseById('ideas', req.params.ideaId);
    if (ideaSelected) {
        res.status(200).send(ideaSelected);
    } else {
        res.status(404).send();
    }
});

apiRouter.put('/ideas/:ideaId', (req, res, next) => {
    const ideaToUpdate = getFromDatabaseById('ideas', req.params.ideaId);
    if (ideaToUpdate) {
        req.body.id = req.params.ideaId;
        const newVersion = updateInstanceInDatabase('ideas', req.body);
        res.status(200).send(newVersion);
    } else {
        res.status(404).send();
    }
});

apiRouter.delete('/ideas/:ideaId', (req, res, next) => {
    const ideaToDelete = getFromDatabaseById('ideas', req.params.ideaId);
    if (ideaToDelete) {
        deleteFromDatabasebyId('ideas', req.params.ideaId);
        res.status(204).send();
    } else {
        res.status(404).send();
    }
});

//handling meeting requests
apiRouter.get('/meetings', (req, res, next) => {
    const meetings = getAllFromDatabase('meetings');
    res.send(meetings);
});

apiRouter.post('/meetings', (req, res, next) => {
    const newMeeting = createMeeting();
    res.status(201).send(newMeeting);
});

apiRouter.delete('/meetings', (req, res, next) => {
    deleteAllFromDatabase('meetings');
    res.status(204).send();
});
module.exports = apiRouter;
