# Workflow Automation Platform - Quick Reference

## 🚀 Getting Started

### Building & Running
```bash
cd /workspaces/workflow-automation-platform
pnpm install
pnpm dev
```

### Accessing the App
- **URL**: http://localhost:5173
- **Workflow ID**: dibakarjayjot@gmail.com

---

## 📋 Key Features at a Glance

| Feature | Location | Description |
|---------|----------|-------------|
| **Node Templates** | Sidebar | 10+ pre-configured node types |
| **Custom Rendering** | Canvas | Color-coded nodes with icons |
| **Node Inspector** | Right Panel | Edit labels, descriptions, parameters |
| **Export/Import** | Settings (⚙️) | Save/load workflows as JSON/YAML |
| **Validation** | Auto | Enforces workflow rules |
| **Error Handling** | Services | Retry logic + clear error messages |

---

## 🎨 Node Types

### Triggers (Green) 🟢
- **Webhook**: Receive HTTP requests
- **Schedule**: CRON-based execution
- **Manual**: User-triggered
- **Email**: Email-triggered workflows

### Controllers (Blue) 🔵
- **If Condition**: Boolean branching
- **Switch**: Multi-way routing
- **Loop**: Iterate over items

### Activities (Purple) 🟣
- **AI Agent**: LLM inference (GPT-4, etc.)
- **Slack**: Send notifications
- **DataFrame Parser**: Data transformation
- **HTTP Request**: API calls
- **Database**: SQL queries
- **JavaScript**: Custom code
- **Wait**: Delays

---

## 📝 Workflow Rules

✅ **Required:**
- At least one trigger node
- Trigger nodes cannot have incoming edges
- All edges must connect valid nodes

✅ **Recommended:**
- Use descriptive labels
- Add descriptions to complex nodes
- Apply templates for consistency

---

## 🎯 Common Tasks

### Create a Simple Workflow
```
1. Drag "Schedule" trigger to canvas
2. Drag "AI Agent" activity below it
3. Connect trigger → AI Agent
4. Select AI Agent, apply template
5. Configure model, prompt parameters
6. Save workflow (💾)
```

### Export Workflow
```
1. Click ⚙️ Settings button
2. Choose "Export (JSON)" or "Export (YAML)"
3. File downloads with timestamp
```

### Import Workflow
```
1. Click ⚙️ Settings button
2. Click "Import"
3. Select JSON/YAML file
4. Workflow loads and validates automatically
```

### Add Custom Parameters
```
1. Select a node on canvas
2. Click "+ Add" in Parameters section
3. Enter parameter name and value
4. Click "✕" to remove
```

---

## 🔧 File Structure

```
src/
├── App.tsx                      # Main component + export/import
├── Canvas.tsx                   # Workflow editor
├── Sidebar.tsx                  # Node selector
├── NodeInspector.tsx            # Node editor
├── WorkflowNode.tsx             # Custom node renderer
├── workflowService.ts           # API client
├── store.ts                     # State management
├── types/workflow.ts            # TypeScript types
├── utils/
│   ├── nodeTemplates.ts         # Node configurations
│   ├── validation.ts            # Workflow validation
│   └── exportImport.ts          # Export/import logic
```

---

## 🔌 API Endpoints

All endpoints use `https://rubik.valyx.com/api/workflow/`

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/{id}` | Fetch workflow |
| PUT | `/{id}` | Save workflow |
| DELETE | `/{id}` | Delete workflow |
| POST | `/{id}/validate` | Validate on server |

---

## 🎓 Best Practices

### Organizing Complex Workflows
- Use descriptive node labels: "Fetch User Data" not "Activity 1"
- Add descriptions for non-obvious nodes
- Group related nodes visually
- Use consistent parameter naming

### Parameter Configuration
- Use valid JSON for complex parameters (e.g., headers, schemas)
- Document expected formats in descriptions
- Test with sample data before saving
- Use quotes for string values

### Error Prevention
- Always save before closing
- Validate before exporting
- Test imported workflows
- Use templates as starting points

---

## 🐛 Troubleshooting

### "Workflow not found"
- Check workflow ID: `dibakarjayjot@gmail.com`
- Verify network connection
- Server may be down - try again

### "Trigger nodes cannot have incoming edges"
- Remove incoming connections to trigger nodes
- Triggers must be starting points only

### "Invalid workflow data"
- Check all required parameters are filled
- Ensure JSON/YAML syntax is correct
- Try exporting then re-importing

### Import fails
- Verify file format (JSON or YAML)
- Check file structure matches export format
- Ensure all node IDs are unique

---

## 💡 Tips & Tricks

- **Quick Template**: Double-click template name to apply instantly
- **Bulk Edit**: Edit description to document node behavior
- **Position Display**: Check exact coordinates in inspector
- **Status Tracking**: Nodes show running/error states
- **Keyboard Shortcuts**: Use standard shortcuts (copy, paste, undo)

---

## 📞 Support

For issues or questions:
1. Check validation errors (auto-shown on save)
2. Review error messages in toasts
3. Check console for detailed logs
4. Verify API connectivity
5. Check file format for import/export

---

## 🔮 Future Features

Planned enhancements:
- [ ] Workflow versioning
- [ ] Collaborative editing
- [ ] Execution logs
- [ ] Advanced scheduling
- [ ] Custom plugins
- [ ] Analytics dashboard
- [ ] Webhook management UI
- [ ] Error recovery strategies

---

**Last Updated**: December 11, 2025
**Version**: 1.0.0
**Status**: Production Ready ✅
