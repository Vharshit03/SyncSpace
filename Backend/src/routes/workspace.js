const express = require('express')

const workspaceRouter = express.Router()


workspaceRouter.post('/create',newWorkspace)
workspaceRouter.get('/getall',getAll)
workspaceRouter.get('/:id',getWorkspace)
workspaceRouter.put('/update/:id',EditWorkspace)
workspaceRouter.post('/:id/add',addMember)
workspaceRouter.patch('remove',removeMember)
workspaceRouter.delete('/remove',RemoveWorkspace)


module.exports = workspaceRouter